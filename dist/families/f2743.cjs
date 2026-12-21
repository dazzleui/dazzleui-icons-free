const {createElement}=require("react");
const {LinearFilmVideoBoombox}=require("../icons/LinearFilmVideoBoombox.cjs");
const styles={linear:LinearFilmVideoBoombox};
function Boombox({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Boombox=Boombox;
