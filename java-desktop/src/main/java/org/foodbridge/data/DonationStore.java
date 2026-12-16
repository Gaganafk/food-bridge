package org.foodbridge.data;

import java.sql.SQLException;
import java.util.List;
import java.util.Optional;
import org.foodbridge.model.Domain.Donation;
import org.foodbridge.model.Domain.Partner;
import org.foodbridge.model.Domain.Status;

public interface DonationStore {
    List<Donation> list(Status status) throws SQLException;
    Optional<Donation> find(long id) throws SQLException;
    long insert(Donation donation) throws SQLException;
    boolean update(Donation donation, Status previous) throws SQLException;
    boolean deleteNew(long id) throws SQLException;
    List<Partner> partners() throws SQLException;
    void addPartner(String name) throws SQLException;
}
