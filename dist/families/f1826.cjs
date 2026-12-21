const {createElement}=require("react");
const {LinearArrowsCaretRight}=require("../icons/LinearArrowsCaretRight.cjs");
const styles={linear:LinearArrowsCaretRight};
function CaretRight({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CaretRight=CaretRight;
