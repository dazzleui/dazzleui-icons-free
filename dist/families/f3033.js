import {createElement} from "react";
import {LinearMoneyCruzeiroSign} from "../icons/LinearMoneyCruzeiroSign.js";
const styles={linear:LinearMoneyCruzeiroSign};
function CruzeiroSign({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CruzeiroSign};
