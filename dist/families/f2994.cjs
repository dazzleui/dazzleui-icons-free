const {createElement}=require("react");
const {LinearMedicalHealthStaffSnake}=require("../icons/LinearMedicalHealthStaffSnake.cjs");
const styles={linear:LinearMedicalHealthStaffSnake};
function StaffSnake({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.StaffSnake=StaffSnake;
