import {createElement} from "react";
import {LinearPeopleUserMinus} from "../icons/LinearPeopleUserMinus.js";
const styles={linear:LinearPeopleUserMinus};
function UserMinus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {UserMinus};
