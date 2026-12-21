const {createElement}=require("react");
const {LinearHolidaysChirstmasStar}=require("../icons/LinearHolidaysChirstmasStar.cjs");
const styles={linear:LinearHolidaysChirstmasStar};
function ChirstmasStar({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ChirstmasStar=ChirstmasStar;
