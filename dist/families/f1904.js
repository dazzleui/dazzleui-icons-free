import {createElement} from "react";
import {LinearAutomotiveGaugeMax} from "../icons/LinearAutomotiveGaugeMax.js";
const styles={linear:LinearAutomotiveGaugeMax};
function GaugeMax({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {GaugeMax};
