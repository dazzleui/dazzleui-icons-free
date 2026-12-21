import {createElement} from "react";
import {LinearEnergyCirclePlug} from "../icons/LinearEnergyCirclePlug.js";
const styles={linear:LinearEnergyCirclePlug};
function CirclePlug({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CirclePlug};
