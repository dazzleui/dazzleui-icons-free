const {createElement}=require("react");
const {LinearArrowsArrowNarrowCircleBrokenDownRight}=require("../icons/LinearArrowsArrowNarrowCircleBrokenDownRight.cjs");
const styles={linear:LinearArrowsArrowNarrowCircleBrokenDownRight};
function ArrowNarrowCircleBrokenDownRight({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowNarrowCircleBrokenDownRight=ArrowNarrowCircleBrokenDownRight;
