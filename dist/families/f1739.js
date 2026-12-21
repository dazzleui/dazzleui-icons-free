import {createElement} from "react";
import {LinearAlertSkullCrossbones} from "../icons/LinearAlertSkullCrossbones.js";
const styles={linear:LinearAlertSkullCrossbones};
function SkullCrossbones({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {SkullCrossbones};
