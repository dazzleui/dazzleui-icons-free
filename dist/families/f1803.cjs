const {createElement}=require("react");
const {LinearArrowsArrowSquareUpRight}=require("../icons/LinearArrowsArrowSquareUpRight.cjs");
const styles={linear:LinearArrowsArrowSquareUpRight};
function ArrowSquareUpRight({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowSquareUpRight=ArrowSquareUpRight;
