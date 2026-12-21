const {createElement}=require("react");
const {LinearArrowsArrowNarrowRightAlignment}=require("../icons/LinearArrowsArrowNarrowRightAlignment.cjs");
const styles={linear:LinearArrowsArrowNarrowRightAlignment};
function ArrowNarrowRightAlignment({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowNarrowRightAlignment=ArrowNarrowRightAlignment;
