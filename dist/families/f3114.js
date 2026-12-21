import {createElement} from "react";
import {LinearPeopleUsers} from "../icons/LinearPeopleUsers.js";
const styles={linear:LinearPeopleUsers};
function Users({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Users};
