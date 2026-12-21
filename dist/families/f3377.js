import {createElement} from "react";
import {LinearTimeHourglass} from "../icons/LinearTimeHourglass.js";
const styles={linear:LinearTimeHourglass};
function Hourglass({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Hourglass};
