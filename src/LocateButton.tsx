import { useMap } from "react-leaflet";
import L from "leaflet";
import { Locate } from "lucide-react";

export default function LocateButton({featureGroupRef}: any) {
	const map = useMap();



	const handleLocate = () => {
		if (!navigator.geolocation) {
			alert("Geolocation not supported");
			return;
		}

		navigator.geolocation.getCurrentPosition((position) => {
            featureGroupRef.current.clearLayers();
			const lat = position.coords.latitude;
			const lng = position.coords.longitude;
            
			const latlng: [number, number] = [lat, lng];
            
			const blinkingIcon = L.divIcon({
                className: "",
				html: '<div class="blink-marker"></div>',
				iconSize: [18, 18],
			});
            
			const currentLocation = L.marker(latlng, {icon: blinkingIcon});
            featureGroupRef.current.addLayer(currentLocation);

			map.setView(latlng, 16);
		});
	};

	return (
		<button
			onClick={handleLocate}
			className="current-loc absolute top-1 right-1 z-9000 bg-white/90 p-3 rounded-full cursor-pointer group"
		>
			<Locate className="transition-transform duration-300 group-hover:scale-115 active:text-red-700" />
		</button>
	);
}
