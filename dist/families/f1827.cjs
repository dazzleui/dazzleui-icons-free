const {createElement}=require("react");
const {LinearArrowsCaretUp}=require("../icons/LinearArrowsCaretUp.cjs");
const styles={linear:LinearArrowsCaretUp};
function CaretUp({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CaretUp=CaretUp;
