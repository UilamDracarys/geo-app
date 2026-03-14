import {
	MapContainer,
	TileLayer,
	LayersControl,
	FeatureGroup,
} from "react-leaflet";
import ActionBar from "./ActionBar";
import { ToastContainer } from "react-toastify";
import { useRef } from "react";

const { BaseLayer, Overlay } = LayersControl;

function App() {
	const center: [number, number] = [10.493574598800125, 123.41472829999998];
	const savedItemsRef = useRef<L.FeatureGroup | null>(null);
	const drawnItemsRef = useRef<L.FeatureGroup | null>(null);
	const refs = {
		savedItemsRef: savedItemsRef,
		drawnItemsRef: drawnItemsRef,
	};

	const defaultBase = localStorage.getItem("basemap") || "Dark";

	return (
		<>
			<div className="w-full h-screen relative" style={styles}>
				<MapContainer
					center={center}
					zoom={13}
					zoomControl={false}
					style={{ height: "100%", width: "100%" }}
				>
					<LayersControl position="topright">
						<BaseLayer checked={defaultBase === "Dark"} name="Dark">
							<TileLayer
								attribution="&copy; OpenStreetMap contributors &copy; CARTO"
								url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
							/>
						</BaseLayer>

						<BaseLayer checked={defaultBase === "Light"} name="Light">
							<TileLayer
								attribution="&copy; OpenStreetMap contributors &copy; CARTO"
								url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
							/>
						</BaseLayer>

						<BaseLayer checked={defaultBase === "OpenStreetMap"} name="OpenStreetMap">
							<TileLayer
								attribution="&copy; OpenStreetMap contributors"
								url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
							/>
						</BaseLayer>

						<Overlay checked name="Saved Features">
							<FeatureGroup ref={savedItemsRef} />
						</Overlay>

						<Overlay checked name="Drawn Features">
							<FeatureGroup ref={drawnItemsRef} />
						</Overlay>
					</LayersControl>
					<ActionBar refs={refs} />
				</MapContainer>
			</div>
			<ToastContainer />
		</>
	);
}

const styles = {
	fontStyle: "JetBrains Mono",
};

export default App;
