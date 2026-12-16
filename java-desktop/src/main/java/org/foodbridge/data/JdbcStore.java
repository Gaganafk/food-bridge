package org.foodbridge.data;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.sql.*;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import org.foodbridge.model.Domain.*;

public final class JdbcStore implements DonationStore {
    private static final String BASE_QUERY = """
        SELECT d.*, p.name AS partner_name
        FROM donations d LEFT JOIN partners p ON p.id = d.partner_id
        """;
    private final String url;

    public JdbcStore(String url) { this.url = url; }

    private Connection connect() throws SQLException {
        return DriverManager.getConnection(url, "sa", "");
    }

    public void initialize() throws IOException, SQLException {
        try (var input = JdbcStore.class.getResourceAsStream("/schema.sql")) {
            if (input == null) throw new IOException("Bundled schema.sql is missing.");
            var sql = new String(input.readAllBytes(), StandardCharsets.UTF_8);
            try (var db = connect()) {
                for (String command : sql.split(";")) {
                    if (!command.isBlank()) {
                        try (var statement = db.prepareStatement(command)) { statement.execute(); }
                    }
                }
            }
        }
    }

    @Override public List<Donation> list(Status status) throws SQLException {
        var rows = new ArrayList<Donation>();
        String query = BASE_QUERY + (status == null ? "" : "WHERE d.status = ? ") + "ORDER BY d.ready_at, d.id";
        try (var db = connect(); var stmt = db.prepareStatement(query)) {
            if (status != null) stmt.setString(1, status.name());
            try (var rs = stmt.executeQuery()) {
                while (rs.next()) rows.add(read(rs));
            }
        }
        return List.copyOf(rows);
    }

    @Override public Optional<Donation> find(long id) throws SQLException {
        try (var db = connect(); var stmt = db.prepareStatement(BASE_QUERY + "WHERE d.id = ?")) {
            stmt.setLong(1, id);
            try (var rs = stmt.executeQuery()) {
                return rs.next() ? Optional.of(read(rs)) : Optional.empty();
            }
        }
    }

    private static Donation read(ResultSet rs) throws SQLException {
        long partnerId = rs.getLong("partner_id");
        Partner partner = rs.wasNull() ? null : new Partner(partnerId, rs.getString("partner_name"));
        return new Donation(rs.getLong("id"), new Donor(rs.getString("donor")), rs.getString("food"),
            rs.getInt("portions"), rs.getString("pickup"), rs.getObject("ready_at", LocalDateTime.class),
            Status.valueOf(rs.getString("status")), partner);
    }

    private static void bind(PreparedStatement stmt, Donation row) throws SQLException {
        stmt.setString(1, row.donor().name());
        stmt.setString(2, row.food());
        stmt.setInt(3, row.portions());
        stmt.setString(4, row.pickup());
        stmt.setObject(5, row.readyAt());
        stmt.setString(6, row.status().name());
        if (row.partner() == null) stmt.setNull(7, Types.BIGINT);
        else stmt.setLong(7, row.partner().id());
    }

    @Override public long insert(Donation row) throws SQLException {
        try (var db = connect(); var stmt = db.prepareStatement(
                "INSERT INTO donations (donor,food,portions,pickup,ready_at,status,partner_id) VALUES (?,?,?,?,?,?,?)",
                Statement.RETURN_GENERATED_KEYS)) {
            bind(stmt, row);
            stmt.executeUpdate();
            try (var keys = stmt.getGeneratedKeys()) {
                if (!keys.next()) throw new SQLException("Donation ID not returned.");
                return keys.getLong(1);
            }
        }
    }

    @Override public boolean update(Donation row, Status previous) throws SQLException {
        try (var db = connect(); var stmt = db.prepareStatement("""
            UPDATE donations SET donor=?,food=?,portions=?,pickup=?,ready_at=?,status=?,partner_id=?
            WHERE id=? AND status=?
            """)) {
            bind(stmt, row);
            stmt.setLong(8, row.id());
            stmt.setString(9, previous.name());
            return stmt.executeUpdate() == 1;
        }
    }

    @Override public boolean deleteNew(long id) throws SQLException {
        try (var db = connect(); var stmt = db.prepareStatement("DELETE FROM donations WHERE id=? AND status='NEW'")) {
            stmt.setLong(1, id);
            return stmt.executeUpdate() == 1;
        }
    }

    @Override public List<Partner> partners() throws SQLException {
        var rows = new ArrayList<Partner>();
        try (var db = connect(); var stmt = db.prepareStatement("SELECT id,name FROM partners ORDER BY name");
             var rs = stmt.executeQuery()) {
            while (rs.next()) rows.add(new Partner(rs.getLong(1), rs.getString(2)));
        }
        return List.copyOf(rows);
    }

    @Override public void addPartner(String name) throws SQLException {
        try (var db = connect(); var stmt = db.prepareStatement("INSERT INTO partners(name) VALUES (?)")) {
            stmt.setString(1, name);
            stmt.executeUpdate();
        }
    }
}
