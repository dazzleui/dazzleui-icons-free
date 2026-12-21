import {createElement} from "react";
import {LinearTimeBell} from "../icons/LinearTimeBell.js";
const styles={linear:LinearTimeBell};
function Bell({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Bell};
