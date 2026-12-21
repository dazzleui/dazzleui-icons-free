import {createElement} from "react";
import {LinearSpinnersGear} from "../icons/LinearSpinnersGear.js";
const styles={linear:LinearSpinnersGear};
function Gear({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Gear};
