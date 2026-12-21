const {createElement}=require("react");
const {LinearArrowsArrowNarrowCircleBrokenDownLeft}=require("../icons/LinearArrowsArrowNarrowCircleBrokenDownLeft.cjs");
const styles={linear:LinearArrowsArrowNarrowCircleBrokenDownLeft};
function ArrowNarrowCircleBrokenDownLeft({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowNarrowCircleBrokenDownLeft=ArrowNarrowCircleBrokenDownLeft;
