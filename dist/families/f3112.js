import {createElement} from "react";
import {LinearPeopleUserXmark} from "../icons/LinearPeopleUserXmark.js";
const styles={linear:LinearPeopleUserXmark};
function UserXmark({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {UserXmark};
