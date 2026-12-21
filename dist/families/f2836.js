import {createElement} from "react";
import {LinearHalloweenScarecrow} from "../icons/LinearHalloweenScarecrow.js";
const styles={linear:LinearHalloweenScarecrow};
function Scarecrow({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Scarecrow};
