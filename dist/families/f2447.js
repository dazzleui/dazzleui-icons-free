import {createElement} from "react";
import {LinearEditingDash} from "../icons/LinearEditingDash.js";
const styles={linear:LinearEditingDash};
function Dash({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Dash};
