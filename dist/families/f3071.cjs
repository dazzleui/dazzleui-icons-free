const {createElement}=require("react");
const {LinearPeopleCircleUser}=require("../icons/LinearPeopleCircleUser.cjs");
const styles={linear:LinearPeopleCircleUser};
function CircleUser({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CircleUser=CircleUser;
