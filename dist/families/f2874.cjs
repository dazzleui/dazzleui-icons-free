const {createElement}=require("react");
const {LinearHolidaysSkatesAlt}=require("../icons/LinearHolidaysSkatesAlt.cjs");
const styles={linear:LinearHolidaysSkatesAlt};
function SkatesAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SkatesAlt=SkatesAlt;
