import {createElement} from "react";
import {LinearMapsSquareParkingSlash} from "../icons/LinearMapsSquareParkingSlash.js";
const styles={linear:LinearMapsSquareParkingSlash};
function SquareParkingSlash({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {SquareParkingSlash};
