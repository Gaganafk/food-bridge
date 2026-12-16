package org.foodbridge.ui;

import java.awt.*;
import java.nio.file.Files;
import java.nio.file.Path;
import java.sql.SQLException;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.time.format.DateTimeParseException;
import java.time.format.ResolverStyle;
import java.util.List;
import javax.swing.*;
import javax.swing.table.AbstractTableModel;
import org.foodbridge.data.JdbcStore;
import org.foodbridge.model.Domain.*;
import org.foodbridge.service.RescueService;

public final class DesktopApp {
    private static final DateTimeFormatter DATE = DateTimeFormatter.ofPattern("uuuu-MM-dd HH:mm")
        .withResolverStyle(ResolverStyle.STRICT);
    private static final Color GREEN = new Color(21, 60, 48);
    private final RescueService service;
    private final JFrame window = new JFrame("Food Bridge • Desktop");
    private final OffersModel model = new OffersModel();
    private final JTable table = new JTable(model);
    private final JComboBox<Object> filter = new JComboBox<>();
    private final JLabel feedback = new JLabel("Ready");
    private final CardLayout layout = new CardLayout();
    private final JPanel cards = new JPanel(layout);

    private DesktopApp(RescueService service) { this.service = service; }

    public static void main(String[] args) {
        try {
            var data = Path.of(System.getProperty("user.home"), ".foodbridge");
            Files.createDirectories(data);
            var repository = new JdbcStore("jdbc:h2:file:" + data.resolve("desktop").toAbsolutePath());
            repository.initialize();
            SwingUtilities.invokeLater(() -> new DesktopApp(new RescueService(repository)).launch());
        } catch (Exception failure) {
            failure.printStackTrace();
            SwingUtilities.invokeLater(() -> JOptionPane.showMessageDialog(null,
                "Food Bridge could not open its local database. Close other running copies and check that your home directory is writable.",
                "Startup error", JOptionPane.ERROR_MESSAGE));
        }
    }

    private void launch() {
        window.setDefaultCloseOperation(WindowConstants.EXIT_ON_CLOSE);
        window.setLayout(new BorderLayout());
        var header = new JPanel(new BorderLayout());
        header.setBackground(GREEN);
        header.setBorder(BorderFactory.createEmptyBorder(16, 22, 16, 22));
        var title = new JLabel("Food Bridge  /  Offline workspace");
        title.setForeground(Color.WHITE);
        title.setFont(title.getFont().deriveFont(Font.BOLD, 20f));
        header.add(title);
        window.add(header, BorderLayout.NORTH);
        cards.add(dashboard(), "home");
        cards.add(offers(), "offers");
        window.add(cards, BorderLayout.CENTER);
        feedback.setBorder(BorderFactory.createEmptyBorder(8, 18, 8, 18));
        window.add(feedback, BorderLayout.SOUTH);
        window.setSize(970, 620);
        window.setMinimumSize(new Dimension(775, 490));
        window.setLocationRelativeTo(null);
        window.setVisible(true);
    }

    private JPanel dashboard() {
        var panel = new JPanel(new BorderLayout(12, 20));
        panel.setBorder(BorderFactory.createEmptyBorder(26, 25, 26, 25));
        var intro = new JLabel("Choose a task to manage a local food rescue.");
        intro.setFont(intro.getFont().deriveFont(Font.BOLD, 20f));
        panel.add(intro, BorderLayout.NORTH);
        var tools = new JPanel(new GridLayout(2, 2, 14, 14));
        tools.add(button("New food offer", () -> edit(null)));
        tools.add(button("Browse & manage offers", this::showOffers));
        tools.add(button("NGO partners", this::partnerDialog));
        tools.add(button("Export donation summary", this::export));
        panel.add(tools);
        return panel;
    }

    private JPanel offers() {
        var panel = new JPanel(new BorderLayout(10, 10));
        panel.setBorder(BorderFactory.createEmptyBorder(14, 14, 14, 14));
        var controls = new JPanel(new FlowLayout(FlowLayout.LEADING, 6, 5));
        controls.add(button("Dashboard", () -> layout.show(cards, "home")));
        controls.add(button("New offer", () -> edit(null)));
        controls.add(button("Edit selected", () -> edit(selected())));
        controls.add(button("Delete new offer", this::remove));
        var label = new JLabel("Status:");
        label.setLabelFor(filter);
        controls.add(label);
        filter.addItem("All statuses");
        for (var status : Status.values()) filter.addItem(status);
        filter.addActionListener(event -> run(this::refresh));
        controls.add(filter);
        panel.add(controls, BorderLayout.NORTH);
        table.setSelectionMode(ListSelectionModel.SINGLE_SELECTION);
        table.setAutoCreateRowSorter(true);
        table.setRowHeight(26);
        table.getAccessibleContext().setAccessibleName("Food donation offers");
        panel.add(new JScrollPane(table), BorderLayout.CENTER);
        return panel;
    }

    private void showOffers() throws SQLException {
        refresh();
        layout.show(cards, "offers");
    }

    private Status selectedFilter() {
        return filter.getSelectedItem() instanceof Status status ? status : null;
    }

    private void refresh() throws SQLException {
        model.replace(service.list(selectedFilter()));
        feedback.setText(model.getRowCount() + " offer(s) shown");
    }

    private Donation selected() throws ValidationException {
        int viewRow = table.getSelectedRow();
        if (viewRow < 0) throw new ValidationException("Select a donation from the table first.");
        return model.rows.get(table.convertRowIndexToModel(viewRow));
    }

    private void edit(Donation existing) throws SQLException {
        if (existing != null && (existing.status() == Status.DELIVERED || existing.status() == Status.CANCELLED)) {
            JOptionPane.showMessageDialog(window, "Delivered or cancelled offers can’t be edited.");
            return;
        }
        var donor = new JTextField(existing == null ? "" : existing.donor().name(), 26);
        var food = new JTextField(existing == null ? "" : existing.food(), 26);
        var portions = new JTextField(existing == null ? "" : Integer.toString(existing.portions()), 26);
        var pickup = new JTextField(existing == null ? "" : existing.pickup(), 26);
        var time = new JTextField(DATE.format(existing == null ? LocalDateTime.now().plusHours(1) : existing.readyAt()), 26);
        var status = new JComboBox<Status>();
        var partner = new JComboBox<Object>();
        var form = new JPanel(new GridLayout(0, 2, 9, 8));
        field(form, "Donor name", donor);
        field(form, "Food", food);
        field(form, "Portions", portions);
        field(form, "Pickup address", pickup);
        field(form, "Ready at (yyyy-MM-dd HH:mm)", time);
        if (existing != null) {
            for (var option : Status.values()) if (existing.status().canMoveTo(option)) status.addItem(option);
            status.setSelectedItem(existing.status());
            partner.addItem("No NGO assigned");
            for (var option : service.partners()) {
                partner.addItem(option);
                if (existing.partner() != null && option.id() == existing.partner().id()) partner.setSelectedItem(option);
            }
            field(form, "Status", status);
            field(form, "NGO partner", partner);
        }
        while (JOptionPane.showConfirmDialog(window, form, existing == null ? "New food offer" : "Edit food offer",
            JOptionPane.OK_CANCEL_OPTION, JOptionPane.PLAIN_MESSAGE) == JOptionPane.OK_OPTION) {
            try {
                var next = existing == null ? Status.NEW : (Status) status.getSelectedItem();
                var ngo = partner.getSelectedItem() instanceof Partner item ? item : null;
                var input = new Donation(existing == null ? 0 : existing.id(), new Donor(donor.getText()),
                    food.getText(), Integer.parseInt(portions.getText().strip()), pickup.getText(),
                    LocalDateTime.parse(time.getText().strip(), DATE), next, ngo);
                long id = service.save(input);
                filter.setSelectedItem("All statuses");
                showOffers();
                feedback.setText("Offer #" + id + " saved • " + next);
                return;
            } catch (NumberFormatException ex) {
                alert("Enter a whole number for portions.");
            } catch (DateTimeParseException ex) {
                alert("Use a valid local pickup date and time: yyyy-MM-dd HH:mm.");
            } catch (ValidationException ex) {
                alert(ex.getMessage());
            }
        }
    }

    private void remove() throws ValidationException, SQLException {
        var item = selected();
        if (item.status() != Status.NEW) throw new ValidationException("Only offers awaiting review can be deleted.");
        if (JOptionPane.showConfirmDialog(window, "Delete offer #" + item.id() + " from this computer?",
            "Confirm deletion", JOptionPane.YES_NO_OPTION, JOptionPane.WARNING_MESSAGE) == JOptionPane.YES_OPTION) {
            service.delete(item.id());
            refresh();
            feedback.setText("Offer #" + item.id() + " deleted");
        }
    }

    private void partnerDialog() throws Exception {
        var list = new JList<>(service.partners().stream().map(Participant::displayName).toArray(String[]::new));
        list.getAccessibleContext().setAccessibleName("NGO partners");
        var name = new JTextField(24);
        var form = new JPanel(new BorderLayout(0, 8));
        var scroll = new JScrollPane(list);
        scroll.setPreferredSize(new Dimension(360, 130));
        form.add(scroll);
        var entry = new JPanel(new FlowLayout(FlowLayout.LEADING));
        field(entry, "New NGO name", name);
        form.add(entry, BorderLayout.SOUTH);
        while (JOptionPane.showConfirmDialog(window, form, "NGO partners • Add or view",
            JOptionPane.OK_CANCEL_OPTION) == JOptionPane.OK_OPTION) {
            try {
                service.addPartner(name.getText());
                list.setListData(service.partners().stream().map(Participant::displayName).toArray(String[]::new));
                feedback.setText("NGO partner added");
                name.setText("");
            } catch (ValidationException error) {
                alert(error.getMessage());
            } catch (SQLException error) {
                if ("23505".equals(error.getSQLState())) alert("That NGO name already exists.");
                else throw error;
            }
        }
    }

    private void export() throws Exception {
        var picker = new JFileChooser();
        picker.setSelectedFile(new java.io.File("food-bridge-summary.csv"));
        if (picker.showSaveDialog(window) == JFileChooser.APPROVE_OPTION) {
            Path target = picker.getSelectedFile().toPath();
            if (Files.exists(target) && JOptionPane.showConfirmDialog(window, "Replace the selected file?",
                "Export summary", JOptionPane.YES_NO_OPTION) != JOptionPane.YES_OPTION) return;
            service.export(target, null);
            feedback.setText("All offers exported to " + target.getFileName());
        }
    }

    private static void field(JPanel panel, String text, JComponent value) {
        var label = new JLabel(text);
        label.setLabelFor(value);
        panel.add(label);
        panel.add(value);
    }

    private JButton button(String title, Task task) {
        var button = new JButton(title);
        button.addActionListener(event -> run(task));
        return button;
    }

    private void alert(String message) {
        JOptionPane.showMessageDialog(window, message, "Food Bridge", JOptionPane.WARNING_MESSAGE);
    }

    private void run(Task task) {
        try {
            task.run();
        } catch (ValidationException error) {
            alert(error.getMessage());
        } catch (Exception error) {
            error.printStackTrace();
            alert("The operation could not finish. Check that your local database or export location is accessible.");
        }
    }

    @FunctionalInterface private interface Task { void run() throws Exception; }

    private static final class OffersModel extends AbstractTableModel {
        private static final String[] COLUMNS = {"ID", "Food", "Portions", "Donor", "Ready at", "Status", "NGO"};
        private List<Donation> rows = List.of();
        void replace(List<Donation> value) { rows = value; fireTableDataChanged(); }
        @Override public int getRowCount() { return rows.size(); }
        @Override public int getColumnCount() { return COLUMNS.length; }
        @Override public String getColumnName(int index) { return COLUMNS[index]; }
        @Override public Class<?> getColumnClass(int index) {
            return switch (index) {
                case 0 -> Long.class;
                case 2 -> Integer.class;
                default -> String.class;
            };
        }
        @Override public Object getValueAt(int row, int column) {
            var entry = rows.get(row);
            return switch (column) {
                case 0 -> entry.id();
                case 1 -> entry.food();
                case 2 -> entry.portions();
                case 3 -> entry.donor().name();
                case 4 -> DATE.format(entry.readyAt());
                case 5 -> entry.status().name();
                case 6 -> entry.partner() == null ? "Unassigned" : entry.partner().name();
                default -> throw new IndexOutOfBoundsException(column);
            };
        }
    }
}
