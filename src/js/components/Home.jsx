import React, { useState } from "react";

//include images into your bundle
import rigoImage from "../../img/rigo-baby.jpg";

//create your first component

const Home = () => {

	const [activeLight, setActiveLight] = useState(null);

	return (
		<div className="text-center">

			<div
				className={`light red ${activeLight === "red" ? "selected" : ""}`}
				onClick={() => setActiveLight(activeLight === "red" ? null : "red")}
			></div>

			<div
				className={`light yellow ${activeLight === "yellow" ? "selected" : ""}`}
				onClick={() => setActiveLight(activeLight === "yellow" ? null : "yellow")}
			></div>

			<div
				className={`light green ${activeLight === "green" ? "selected" : ""}`}
				onClick={() => setActiveLight(activeLight === "green" ? null : "green")}
			></div>

		</div>
	);
};

export default Home;