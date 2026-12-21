const {createElement}=require("react");
const {LinearArrowsArrowSquareDownLeft}=require("../icons/LinearArrowsArrowSquareDownLeft.cjs");
const styles={linear:LinearArrowsArrowSquareDownLeft};
function ArrowSquareDownLeft({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowSquareDownLeft=ArrowSquareDownLeft;
