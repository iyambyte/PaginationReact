export default function RenderTableComponent(){

    // Define your data as an array
    const taskData = [
        { id: 1, name: "Complete Project", status: "Pending" },
        { id: 2, name: "Review Code", status: "In Progress" },
        { id: 3, name: "Deploy App", status: "Completed" }
    ];

    return(
        <div>
        <table border="1" style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
                <tr>
                    <th style={{ padding: "10px", textAlign: "left" }}>ID</th>
                    <th style={{ padding: "10px", textAlign: "left" }}>Name</th>
                    <th style={{ padding: "10px", textAlign: "left" }}>Status</th>
                </tr>
            </thead>
            <tbody>
                {/* Use .map() to iterate over data and create table rows */}
                {taskData.map((task) => (
                    <tr key={task.id}>
                        <td style={{ padding: "10px" }}>{task.id}</td>
                        <td style={{ padding: "10px" }}>{task.name}</td>
                        <td style={{ padding: "10px" }}>{task.status}</td>
                    </tr>
                ))}
            </tbody>
        </table>
        </div>
    );
}