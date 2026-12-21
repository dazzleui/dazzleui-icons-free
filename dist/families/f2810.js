import {createElement} from "react";
import {LinearHalloweenCleaverBlood} from "../icons/LinearHalloweenCleaverBlood.js";
const styles={linear:LinearHalloweenCleaverBlood};
function CleaverBlood({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CleaverBlood};
