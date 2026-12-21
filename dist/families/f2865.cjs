const {createElement}=require("react");
const {LinearHolidaysMenorah}=require("../icons/LinearHolidaysMenorah.cjs");
const styles={linear:LinearHolidaysMenorah};
function Menorah({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Menorah=Menorah;
