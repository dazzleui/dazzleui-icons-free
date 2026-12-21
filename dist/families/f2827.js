import {createElement} from "react";
import {LinearHalloweenHatWitch} from "../icons/LinearHalloweenHatWitch.js";
const styles={linear:LinearHalloweenHatWitch};
function HatWitch({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {HatWitch};
