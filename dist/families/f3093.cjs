const {createElement}=require("react");
const {LinearPeopleUserPenAlt}=require("../icons/LinearPeopleUserPenAlt.cjs");
const styles={linear:LinearPeopleUserPenAlt};
function UserPenAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.UserPenAlt=UserPenAlt;
