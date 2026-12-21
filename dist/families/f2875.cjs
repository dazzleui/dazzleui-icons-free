const {createElement}=require("react");
const {LinearHolidaysSkates}=require("../icons/LinearHolidaysSkates.cjs");
const styles={linear:LinearHolidaysSkates};
function Skates({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Skates=Skates;
