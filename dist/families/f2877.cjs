const {createElement}=require("react");
const {LinearHolidaysSnowmanHead}=require("../icons/LinearHolidaysSnowmanHead.cjs");
const styles={linear:LinearHolidaysSnowmanHead};
function SnowmanHead({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.SnowmanHead=SnowmanHead;
