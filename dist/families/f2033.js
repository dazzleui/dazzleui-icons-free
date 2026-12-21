import {createElement} from "react";
import {LinearBusinessPodium} from "../icons/LinearBusinessPodium.js";
const styles={linear:LinearBusinessPodium};
function Podium({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Podium};
