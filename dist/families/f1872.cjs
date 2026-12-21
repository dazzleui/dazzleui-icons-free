const {createElement}=require("react");
const {LinearArrowsRefreshCcwAlt3}=require("../icons/LinearArrowsRefreshCcwAlt3.cjs");
const styles={linear:LinearArrowsRefreshCcwAlt3};
function RefreshCcwAlt3({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.RefreshCcwAlt3=RefreshCcwAlt3;
