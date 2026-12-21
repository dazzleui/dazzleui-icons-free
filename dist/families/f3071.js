import {createElement} from "react";
import {LinearPeopleCircleUser} from "../icons/LinearPeopleCircleUser.js";
const styles={linear:LinearPeopleCircleUser};
function CircleUser({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {CircleUser};
