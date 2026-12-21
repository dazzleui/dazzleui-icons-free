import {createElement} from "react";
import {LinearEnergySatelliteDish} from "../icons/LinearEnergySatelliteDish.js";
const styles={linear:LinearEnergySatelliteDish};
function SatelliteDish({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {SatelliteDish};
