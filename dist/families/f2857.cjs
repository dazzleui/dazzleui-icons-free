const {createElement}=require("react");
const {LinearHolidaysChristmasStar}=require("../icons/LinearHolidaysChristmasStar.cjs");
const styles={linear:LinearHolidaysChristmasStar};
function ChristmasStar({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ChristmasStar=ChristmasStar;
