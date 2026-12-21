const {createElement}=require("react");
const {LinearPeopleUserPen}=require("../icons/LinearPeopleUserPen.cjs");
const styles={linear:LinearPeopleUserPen};
function UserPen({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.UserPen=UserPen;
