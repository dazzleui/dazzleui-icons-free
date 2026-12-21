const {createElement}=require("react");
const {LinearHolidaysOrnament}=require("../icons/LinearHolidaysOrnament.cjs");
const styles={linear:LinearHolidaysOrnament};
function Ornament({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Ornament=Ornament;
