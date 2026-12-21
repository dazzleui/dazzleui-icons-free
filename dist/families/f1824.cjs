const {createElement}=require("react");
const {LinearArrowsCaretLeft}=require("../icons/LinearArrowsCaretLeft.cjs");
const styles={linear:LinearArrowsCaretLeft};
function CaretLeft({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CaretLeft=CaretLeft;
