import {createElement} from "react";
import {LinearMapsSquareParking} from "../icons/LinearMapsSquareParking.js";
const styles={linear:LinearMapsSquareParking};
function SquareParking({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {SquareParking};
