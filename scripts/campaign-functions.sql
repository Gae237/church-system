-- Function to increment campaign amount
CREATE OR REPLACE FUNCTION increment_campaign_amount(campaign_id UUID, amount DECIMAL)
RETURNS void AS $$
BEGIN
    UPDATE campaigns 
    SET current_amount = current_amount + amount,
        updated_at = NOW()
    WHERE id = campaign_id;
END;
$$ LANGUAGE plpgsql;

-- Function to get donation statistics
CREATE OR REPLACE FUNCTION get_donation_stats(start_date DATE DEFAULT NULL, end_date DATE DEFAULT NULL)
RETURNS TABLE(
    total_amount DECIMAL,
    total_count BIGINT,
    avg_amount DECIMAL,
    tithe_amount DECIMAL,
    offering_amount DECIMAL,
    special_amount DECIMAL,
    campaign_amount DECIMAL
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        COALESCE(SUM(d.amount), 0) as total_amount,
        COUNT(d.id) as total_count,
        COALESCE(AVG(d.amount), 0) as avg_amount,
        COALESCE(SUM(CASE WHEN d.type = 'tithe' THEN d.amount ELSE 0 END), 0) as tithe_amount,
        COALESCE(SUM(CASE WHEN d.type = 'offering' THEN d.amount ELSE 0 END), 0) as offering_amount,
        COALESCE(SUM(CASE WHEN d.type = 'special' THEN d.amount ELSE 0 END), 0) as special_amount,
        COALESCE(SUM(CASE WHEN d.type = 'campaign' THEN d.amount ELSE 0 END), 0) as campaign_amount
    FROM donations d
    WHERE d.status = 'completed'
    AND (start_date IS NULL OR d.created_at::date >= start_date)
    AND (end_date IS NULL OR d.created_at::date <= end_date);
END;
$$ LANGUAGE plpgsql;
