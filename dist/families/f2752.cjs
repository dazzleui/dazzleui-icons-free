const {createElement}=require("react");
const {LinearFilmVideoClapperboard}=require("../icons/LinearFilmVideoClapperboard.cjs");
const styles={linear:LinearFilmVideoClapperboard};
function Clapperboard({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Clapperboard=Clapperboard;
