const {createElement}=require("react");
const {LinearArrowsArrowSquareUpLeft}=require("../icons/LinearArrowsArrowSquareUpLeft.cjs");
const styles={linear:LinearArrowsArrowSquareUpLeft};
function ArrowSquareUpLeft({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowSquareUpLeft=ArrowSquareUpLeft;
