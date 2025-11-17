export default function PlanItem({ day, workout }) {
    return (
        <div className="plan-item">
            <h3>{day}</h3>
            <p>{workout}</p>
        </div>
    );
}
