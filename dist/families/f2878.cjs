const {createElement}=require("react");
const {LinearHolidaysSnowman}=require("../icons/LinearHolidaysSnowman.cjs");
const styles={linear:LinearHolidaysSnowman};
function Snowman({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Snowman=Snowman;
