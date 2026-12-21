import {createElement} from "react";
import {LinearBuildingsToriiGate} from "../icons/LinearBuildingsToriiGate.js";
const styles={linear:LinearBuildingsToriiGate};
function ToriiGate({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {ToriiGate};
