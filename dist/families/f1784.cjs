const {createElement}=require("react");
const {LinearArrowsArrowNarrowTopAlignment}=require("../icons/LinearArrowsArrowNarrowTopAlignment.cjs");
const styles={linear:LinearArrowsArrowNarrowTopAlignment};
function ArrowNarrowTopAlignment({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ArrowNarrowTopAlignment=ArrowNarrowTopAlignment;
