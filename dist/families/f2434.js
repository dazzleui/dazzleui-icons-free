import {createElement} from "react";
import {LinearEditingBandage} from "../icons/LinearEditingBandage.js";
const styles={linear:LinearEditingBandage};
function Bandage({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Bandage};
