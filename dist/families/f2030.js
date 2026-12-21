import {createElement} from "react";
import {LinearBusinessPercent} from "../icons/LinearBusinessPercent.js";
const styles={linear:LinearBusinessPercent};
function Percent({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Percent};
