import {createElement} from "react";
import {LinearSpinnersGearAlt} from "../icons/LinearSpinnersGearAlt.js";
const styles={linear:LinearSpinnersGearAlt};
function GearAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {GearAlt};
