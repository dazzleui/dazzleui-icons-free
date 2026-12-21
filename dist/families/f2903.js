import {createElement} from "react";
import {LinearMapsCircleParkingSplash} from "../icons/LinearMapsCircleParkingSplash.js";
const styles={linear:LinearMapsCircleParkingSplash};
function CircleParkingSplash({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CircleParkingSplash};
