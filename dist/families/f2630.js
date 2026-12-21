import {createElement} from "react";
import {LinearEnergyWifiFair} from "../icons/LinearEnergyWifiFair.js";
const styles={linear:LinearEnergyWifiFair};
function WifiFair({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {WifiFair};
