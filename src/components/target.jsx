import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const Target = (props) => {
	const targetRef = useRef();

	useGSAP(() => {
		gsap.to(targetRef.current.position, {
			y: targetRef.current.position.y + 0.5,
			duration: 1.5,
			repeat: -1,
			yoyo: true,
		});
	});

	return (
		<group {...props} ref={targetRef} rotation={[0, Math.PI / 5, 0]} scale={1.5}>
			<mesh position={[0, -2.3, 0]} castShadow>
				<cylinderGeometry args={[0.9, 1.1, 0.2, 32]} />
				<meshStandardMaterial color="#1c1c21" metalness={0.4} roughness={0.6} />
			</mesh>
			<mesh position={[0, -1.2, 0]} castShadow>
				<cylinderGeometry args={[0.12, 0.12, 2.2, 16]} />
				<meshStandardMaterial color="#3a3a49" metalness={0.5} roughness={0.5} />
			</mesh>
			<mesh position={[0, 0.4, 0]}>
				<circleGeometry args={[1.25, 64]} />
				<meshStandardMaterial color="#0e0e10" side={2} />
			</mesh>
			{[1.2, 0.9, 0.6, 0.3].map((radius, index) => (
				<mesh key={radius} position={[0, 0.4, 0.05 + index * 0.001]}>
					<torusGeometry args={[radius, 0.09, 16, 64]} />
					<meshStandardMaterial
						color={index % 2 === 0 ? "#f8f8f8" : "#e11d48"}
					/>
				</mesh>
			))}
		</group>
	);
};

export default Target;
