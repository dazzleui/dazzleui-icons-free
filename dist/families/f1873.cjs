const {createElement}=require("react");
const {LinearArrowsRefreshCcwAlt4}=require("../icons/LinearArrowsRefreshCcwAlt4.cjs");
const styles={linear:LinearArrowsRefreshCcwAlt4};
function RefreshCcwAlt4({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.RefreshCcwAlt4=RefreshCcwAlt4;
